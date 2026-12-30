<template>
  <div class="flex flex-col gap-2">
    <!-- Header Row -->
    <div class="relative flex items-center justify-between gap-3 flex-wrap">
      <div class="flex items-center gap-2">
        <label class="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
          <span>🎛️ Z2M Switches</span>
          <span class="text-[10px] bg-slate-800 text-slate-300 px-1.5 py-0.2 rounded-full font-mono">
            {{ bindings.length }}
          </span>
        </label>
      </div>

      <!-- Add Z2M Switch Trigger -->
      <div>
        <button
          ref="triggerBtnRef"
          type="button"
          @click="toggleAddDropdown"
          class="text-xs px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold transition cursor-pointer flex items-center gap-1.5 shadow-sm shadow-emerald-500/20"
        >
          <span>+ Add Z2M Switch</span>
          <span class="text-[10px] opacity-80">&blacktriangledown;</span>
        </button>

        <!-- Add Switch Popover -->
        <div
          v-if="isAddOpen"
          ref="dropdownRef"
          class="absolute left-0 sm:left-auto sm:right-0 top-full mt-2 w-full sm:w-96 max-w-[calc(100vw-2rem)] bg-slate-900 border border-slate-700/80 rounded-xl shadow-2xl z-50 p-3.5 flex flex-col gap-3 backdrop-blur-md"
        >
          <div class="flex items-center justify-between border-b border-slate-800 pb-2">
            <div class="flex items-center gap-2 min-w-0">
              <span class="text-xs font-bold text-slate-200 truncate">Found Zigbee2MQTT Devices</span>
              <span class="text-[10px] bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded-full font-mono shrink-0">
                {{ filteredSwitches.length }}/{{ allSwitches.length }}
              </span>
            </div>
            <button
              type="button"
              @click="isAddOpen = false"
              class="text-slate-400 hover:text-slate-200 text-sm cursor-pointer shrink-0"
            >
              &times;
            </button>
          </div>

          <!-- Search Input -->
          <div class="relative">
            <input
              ref="searchInputRef"
              v-model="searchQuery"
              type="search"
              placeholder="Search found devices by name, topic, model, or area..."
              aria-label="Search Zigbee2MQTT devices"
              class="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 pr-7 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
            />
            <button
              v-if="searchQuery"
              type="button"
              @click="searchQuery = ''"
              aria-label="Clear device search"
              class="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 text-xs cursor-pointer"
            >
              &times;
            </button>
          </div>

          <!-- Area Filter Tabs -->
          <div class="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-none text-[11px]">
            <button
              type="button"
              @click="selectedAreaId = null"
              :class="[
                'px-2 py-0.5 rounded-md whitespace-nowrap transition cursor-pointer font-medium',
                selectedAreaId === null
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-950 text-slate-400 hover:text-slate-200',
              ]"
            >
              All Areas
            </button>
            <button
              v-for="area in areas"
              :key="area.area_id"
              type="button"
              @click="selectedAreaId = area.area_id"
              :class="[
                'px-2 py-0.5 rounded-md whitespace-nowrap transition cursor-pointer font-medium',
                selectedAreaId === area.area_id
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-950 text-slate-400 hover:text-slate-200',
              ]"
            >
              {{ area.name }}
            </button>
          </div>

          <!-- Discovered Switches List -->
          <div class="max-h-56 overflow-y-auto flex flex-col gap-1 pr-1">
            <div
              v-if="filteredSwitches.length === 0"
              class="text-center py-4 text-xs text-slate-500"
            >
              No Zigbee2MQTT devices match "{{ searchQuery || selectedAreaName }}".
            </div>

            <button
              v-for="sw in filteredSwitches"
              :key="sw.topic"
              type="button"
              :disabled="assignedTopics.has(sw.topic)"
              @click="addDiscoveredSwitch(sw)"
              :class="[
                'w-full text-left border rounded-lg p-2 transition flex items-center justify-between gap-2 group',
                assignedTopics.has(sw.topic)
                  ? 'bg-slate-950/40 border-slate-800/60 opacity-60 cursor-default'
                  : 'bg-slate-950/70 hover:bg-slate-800 border-slate-800/80 hover:border-emerald-500/50 cursor-pointer',
              ]"
            >
              <div class="flex flex-col min-w-0">
                <div class="text-xs font-semibold text-slate-200 group-hover:text-emerald-300 truncate">
                  {{ sw.name }}
                </div>
                <div class="text-[10px] font-mono text-slate-500 truncate">
                  {{ sw.topic }}
                </div>
              </div>

              <div class="flex items-center gap-1.5 shrink-0 flex-wrap justify-end">
                <span
                  v-if="sw.area_name"
                  class="text-[10px] bg-slate-900 border border-slate-800 text-slate-400 px-1.5 py-0.5 rounded"
                >
                  {{ sw.area_name }}
                </span>
                <span
                  v-if="sw.model"
                  class="text-[10px] bg-slate-900 border border-slate-800 text-slate-300 font-mono px-1.5 py-0.5 rounded"
                >
                  {{ sw.model }}
                </span>
                <span class="text-[10px] bg-emerald-950/70 border border-emerald-800/70 text-emerald-300 font-mono px-1.5 py-0.5 rounded">
                  {{ PROFILE_LABELS[sw.recommended_profile] }}
                </span>
                <span
                  v-if="assignedTopics.has(sw.topic)"
                  class="text-[10px] bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded font-semibold"
                >
                  Added
                </span>
              </div>
            </button>
          </div>

          <!-- Manual MQTT Topic Entry -->
          <div class="border-t border-slate-800 pt-2.5 flex flex-col gap-1.5">
            <label class="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
              Add Manual MQTT Topic
            </label>
            <input
              v-model="manualTopic"
              @keydown.enter.prevent="addManualSwitch"
              type="text"
              placeholder="zigbee2mqtt/hallway_switch"
              class="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1 text-xs font-mono text-slate-200 placeholder-slate-600 focus:outline-none focus:border-emerald-500"
            />
            <div class="flex items-center gap-1.5 min-w-0">
              <select
                v-model="manualProfile"
                aria-label="Manual switch profile"
                class="flex-1 min-w-0 bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
              >
                <option v-for="prof in PROFILE_OPTIONS" :key="prof.value" :value="prof.value">
                  {{ prof.label }}
                </option>
              </select>
              <button
                type="button"
                @click="addManualSwitch"
                :disabled="!canAddManualTopic"
                class="shrink-0 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:hover:bg-slate-800 text-slate-200 text-xs font-medium transition cursor-pointer"
              >
                Add
              </button>
            </div>
            <p v-if="manualTopicError" class="text-[11px] text-rose-400">
              {{ manualTopicError }}
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Assigned Switch Chips -->
    <div class="flex flex-wrap gap-1.5 items-center">
      <div
        v-if="bindings.length === 0"
        class="text-xs text-slate-500 italic py-1"
      >
        No Zigbee2MQTT switches bound to this room yet. Click "+ Add Z2M Switch" to bind a wall switch or remote.
      </div>

      <div
        v-for="(binding, idx) in bindings"
        :key="binding.topic"
        class="max-w-full"
      >
        <div
          class="group text-xs bg-slate-950 border text-slate-300 pl-2.5 pr-1.5 py-1 rounded-lg flex flex-wrap items-center gap-x-2 gap-y-1 max-w-full transition shadow-sm"
          :class="editingIndex === idx ? 'border-emerald-500' : 'border-slate-800 hover:border-slate-700'"
        >
          <span class="w-2 h-2 rounded-full bg-emerald-400 shrink-0"></span>
          <button
            type="button"
            @click.stop="toggleEditBinding(idx)"
            class="flex flex-col text-left cursor-pointer min-w-0 max-w-full"
          >
            <span class="text-[11px] font-sans font-semibold text-slate-200 leading-tight truncate">
              {{ getSwitchDisplayName(binding) }}
            </span>
            <span class="text-[9px] text-slate-500 font-mono leading-none truncate">
              {{ binding.topic }}
            </span>
          </button>

          <span class="text-[10px] bg-emerald-950/70 border border-emerald-800/80 text-emerald-300 px-1.5 py-0.5 rounded font-mono shrink-0">
            {{ PROFILE_LABELS[binding.profile] }}
          </span>

          <span
            v-if="binding.companion_programs && binding.companion_programs.length > 0"
            class="text-[10px] bg-indigo-950/70 border border-indigo-800/80 text-indigo-300 px-1.5 py-0.5 rounded font-mono shrink-0"
            :title="`Companions: ${binding.companion_programs.join(', ')}`"
          >
            +{{ binding.companion_programs.length }} room{{ binding.companion_programs.length === 1 ? '' : 's' }}
          </span>

          <div class="flex items-center gap-1 ml-auto sm:ml-0 shrink-0">
            <button
              type="button"
              @click.stop="toggleEditBinding(idx)"
              class="text-slate-500 hover:text-emerald-300 p-0.5 rounded hover:bg-slate-800 transition cursor-pointer"
              :title="`Configure ${binding.topic}`"
            >
              <svg class="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor">
                <path
                  fill-rule="evenodd"
                  d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z"
                  clip-rule="evenodd"
                />
              </svg>
            </button>

            <button
              type="button"
              @click.stop="removeBinding(idx)"
              class="text-slate-500 hover:text-rose-400 p-0.5 rounded transition cursor-pointer hover:bg-rose-950/40"
              :title="`Remove ${binding.topic} from room`"
            >
              <svg class="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor">
                <path
                  fill-rule="evenodd"
                  d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                  clip-rule="evenodd"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Responsive Inline Configuration Panel -->
    <div
      v-if="editingBinding && editingIndex !== null"
      ref="editorRef"
      @click.stop
      class="w-full bg-slate-950/90 border border-emerald-700/60 rounded-xl shadow-xl p-3.5 sm:p-4 flex flex-col gap-3.5 min-w-0"
    >
      <div class="flex items-center justify-between gap-2 border-b border-slate-800 pb-2">
        <div class="min-w-0">
          <div class="text-xs font-bold text-slate-100 truncate">
            {{ getSwitchDisplayName(editingBinding) }}
          </div>
          <div class="text-[10px] font-mono text-slate-500 truncate">
            {{ editingBinding.topic }}
          </div>
        </div>
        <button
          type="button"
          @click="editingIndex = null"
          class="text-slate-400 hover:text-slate-200 text-sm cursor-pointer shrink-0"
        >
          &times;
        </button>
      </div>

      <!-- Profile Selector -->
      <div class="flex flex-col gap-1.5">
        <label class="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
          Device Profile
        </label>
        <select
          :value="editingBinding.profile"
          @change="updateBinding(editingIndex, { profile: ($event.target as HTMLSelectElement).value as Z2mSwitchProfile })"
          class="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
        >
          <option v-for="prof in PROFILE_OPTIONS" :key="prof.value" :value="prof.value">
            {{ prof.label }}
          </option>
        </select>

        <!-- Read-only Active Mapping Summary -->
        <div class="bg-slate-900/80 border border-slate-800 rounded-lg p-2 flex flex-col gap-1">
          <span class="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
            Active Button Mappings
          </span>
          <div v-if="getEffectiveMappings(editingBinding).length === 0" class="text-[11px] text-slate-500 italic">
            No mappings configured yet. Add custom action overrides below.
          </div>
          <div v-else class="flex flex-wrap gap-1">
            <span
              v-for="[act, op] in getEffectiveMappings(editingBinding)"
              :key="act"
              class="text-[10px] font-mono bg-slate-950 border border-slate-800 text-slate-300 px-1.5 py-0.5 rounded break-all"
            >
              {{ act }} &rarr; <span class="text-emerald-300">{{ op }}</span>
            </span>
          </div>
        </div>
      </div>

      <!-- Numeric Dimming Controls -->
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <div class="flex flex-col gap-1">
          <label :for="`step-${editingIndex}`" class="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
            Click Step (%)
          </label>
          <input
            :id="`step-${editingIndex}`"
            type="number"
            min="1"
            max="50"
            :value="editingBinding.step ?? 10"
            @input="updateNumericField(editingIndex, 'step', ($event.target as HTMLInputElement).value, 1, 50)"
            class="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-xs font-mono text-slate-100 focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div class="flex flex-col gap-1">
          <label :for="`hold-rate-${editingIndex}`" class="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
            Hold Speed (%/s)
          </label>
          <input
            :id="`hold-rate-${editingIndex}`"
            type="number"
            min="5"
            max="50"
            :value="editingBinding.hold_rate ?? 20"
            @input="updateNumericField(editingIndex, 'hold_rate', ($event.target as HTMLInputElement).value, 5, 50)"
            class="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-xs font-mono text-slate-100 focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div class="flex flex-col gap-1">
          <label :for="`min-hold-${editingIndex}`" class="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
            Hold Dim Floor (%)
          </label>
          <input
            :id="`min-hold-${editingIndex}`"
            type="number"
            min="0"
            max="20"
            :value="editingBinding.min_hold_brightness ?? 1"
            @input="updateNumericField(editingIndex, 'min_hold_brightness', ($event.target as HTMLInputElement).value, 0, 20)"
            class="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-xs font-mono text-slate-100 focus:outline-none focus:border-emerald-500"
          />
        </div>
      </div>
      <p class="text-[10px] text-slate-400 -mt-2">
        Hold Dim Floor: <code class="text-slate-300">0%</code> turns lights off when dimmed all the way down; <code class="text-slate-300">1–20%</code> clamps at the lowest dim level.
      </p>

      <!-- Companion Rooms Multi-select -->
      <div class="flex flex-col gap-1.5">
        <label class="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
          Companion Rooms (Optional)
        </label>
        <div v-if="siblingPrograms.length === 0" class="text-[11px] text-slate-500 italic">
          Add another room to enable companion-room long-press controls.
        </div>
        <div v-else class="flex flex-wrap gap-1.5">
          <button
            v-for="progName in siblingPrograms"
            :key="progName"
            type="button"
            @click="toggleCompanion(editingIndex, progName)"
            :class="[
              'text-[11px] px-2 py-0.5 rounded-full border transition cursor-pointer font-mono',
              isCompanionSelected(editingBinding, progName)
                ? 'bg-indigo-600 border-indigo-500 text-white'
                : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-slate-200',
            ]"
          >
            {{ progName }}
          </button>
        </div>
      </div>

      <!-- Collapsible Custom Action Overrides -->
      <div class="border-t border-slate-800 pt-2.5 flex flex-col gap-2">
        <button
          type="button"
          @click="showOverrides = !showOverrides"
          class="flex items-center justify-between text-[11px] font-semibold text-slate-300 hover:text-white cursor-pointer"
        >
          <span>
            Custom Action Overrides
            <span
              v-if="editingBinding.actions && Object.keys(editingBinding.actions).length > 0"
              class="text-[10px] font-mono text-emerald-400 ml-1"
            >
              ({{ Object.keys(editingBinding.actions).length }})
            </span>
          </span>
          <span class="text-[10px] text-slate-400">{{ showOverrides ? '▲' : '▼' }}</span>
        </button>

        <div v-if="showOverrides" class="flex flex-col gap-2.5">
          <!-- Default Supported Actions for Profile -->
          <div v-if="getDefaultProfileActions(editingBinding).length > 0" class="flex flex-col gap-1.5">
            <span class="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
              Supported Actions for {{ PROFILE_LABELS[editingBinding.profile] }}
            </span>
            <div class="max-h-56 overflow-y-auto flex flex-col gap-1.5 pr-1">
              <div
                v-for="[actKey, defaultOp] in getDefaultProfileActions(editingBinding)"
                :key="actKey"
                class="flex flex-wrap sm:flex-nowrap items-center gap-1.5 min-w-0 bg-slate-900/60 border rounded-lg px-2 py-1"
                :class="isActionOverridden(editingBinding, actKey) ? 'border-emerald-700/80' : 'border-slate-800'"
              >
                <div class="flex items-center gap-1.5 flex-1 min-w-0">
                  <span class="text-[11px] font-mono text-slate-200 truncate">
                    {{ actKey }}
                  </span>
                  <span
                    v-if="isActionOverridden(editingBinding, actKey)"
                    class="text-[9px] bg-emerald-950/80 border border-emerald-800 text-emerald-300 px-1 py-0.2 rounded shrink-0"
                  >
                    override
                  </span>
                </div>
                <div class="flex items-center gap-1 shrink-0 max-w-full">
                  <select
                    :aria-label="`Operation for ${actKey}`"
                    :value="editingBinding.actions?.[actKey] ?? defaultOp"
                    @change="setActionOverride(editingIndex, actKey, ($event.target as HTMLSelectElement).value as Z2mSwitchOperation)"
                    class="min-w-0 max-w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-[11px] font-mono text-slate-200 focus:outline-none focus:border-emerald-500"
                  >
                    <option v-for="op in OPERATION_OPTIONS" :key="op" :value="op">
                      {{ op }}{{ op === defaultOp ? ' (default)' : '' }}
                    </option>
                  </select>
                  <button
                    v-if="isActionOverridden(editingBinding, actKey)"
                    type="button"
                    @click="removeActionOverride(editingIndex, actKey)"
                    class="text-slate-400 hover:text-amber-300 px-1 text-xs cursor-pointer shrink-0"
                    :title="`Reset ${actKey} to default (${defaultOp})`"
                  >
                    &#8634;
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Extra Custom Actions Not in Profile Defaults -->
          <div v-if="getCustomExtraActions(editingBinding).length > 0" class="flex flex-col gap-1.5">
            <span class="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
              Additional Custom Actions
            </span>
            <div
              v-for="[actKey, opVal] in getCustomExtraActions(editingBinding)"
              :key="actKey"
              class="flex flex-wrap sm:flex-nowrap items-center gap-1.5 min-w-0 bg-slate-900/60 border border-indigo-800/70 rounded-lg px-2 py-1"
            >
              <div class="flex items-center gap-1.5 flex-1 min-w-0">
                <span class="text-[11px] font-mono text-slate-200 truncate">
                  {{ actKey }}
                </span>
                <span class="text-[9px] bg-indigo-950/80 border border-indigo-800 text-indigo-300 px-1 py-0.2 rounded shrink-0">
                  custom
                </span>
              </div>
              <div class="flex items-center gap-1 shrink-0 max-w-full">
                <select
                  :aria-label="`Operation for ${actKey}`"
                  :value="opVal"
                  @change="setActionOverride(editingIndex, actKey, ($event.target as HTMLSelectElement).value as Z2mSwitchOperation)"
                  class="min-w-0 max-w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-[11px] font-mono text-slate-200 focus:outline-none focus:border-emerald-500"
                >
                  <option v-for="op in OPERATION_OPTIONS" :key="op" :value="op">{{ op }}</option>
                </select>
                <button
                  type="button"
                  @click="removeActionOverride(editingIndex, actKey)"
                  class="text-slate-500 hover:text-rose-400 px-1 text-xs cursor-pointer shrink-0"
                  :title="`Remove override ${actKey}`"
                >
                  &times;
                </button>
              </div>
            </div>
          </div>

          <!-- Add Any Custom Action -->
          <div class="flex flex-col gap-1 border-t border-slate-800/80 pt-2">
            <label class="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
              Add Custom Action
            </label>
            <div class="flex flex-wrap sm:flex-nowrap items-center gap-1.5 min-w-0">
              <input
                v-model="newOverrideAction"
                @keydown.enter.prevent="addActionOverride(editingIndex)"
                type="text"
                :list="`z2m-action-suggestions-${editingIndex}`"
                aria-label="Custom Z2M action token"
                placeholder="arrow_right_hold"
                class="flex-1 min-w-[120px] bg-slate-900 border border-slate-700 rounded px-2 py-1 text-[11px] font-mono text-slate-200 placeholder-slate-600 focus:outline-none focus:border-emerald-500"
              />
              <datalist :id="`z2m-action-suggestions-${editingIndex}`">
                <option v-for="suggestion in COMMON_CUSTOM_ACTION_SUGGESTIONS" :key="suggestion" :value="suggestion" />
              </datalist>
              <div class="flex items-center gap-1.5 flex-1 sm:flex-initial min-w-0">
                <select
                  v-model="newOverrideOperation"
                  aria-label="Override operation"
                  class="flex-1 min-w-0 bg-slate-900 border border-slate-700 rounded px-2 py-1 text-[11px] font-mono text-slate-200"
                >
                  <option v-for="op in OPERATION_OPTIONS" :key="op" :value="op">{{ op }}</option>
                </select>
                <button
                  type="button"
                  @click="addActionOverride(editingIndex)"
                  :disabled="!newOverrideAction.trim()"
                  class="shrink-0 px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 text-[11px] font-semibold cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, nextTick, onMounted, onUnmounted } from 'vue'
import type {
  DiscoveredZ2mSwitch,
  Z2mSwitchBinding,
  Z2mSwitchOperation,
  Z2mSwitchProfile,
} from '../types'
import { entityService } from '../services/entityService'

const PROFILE_LABELS: Record<Z2mSwitchProfile, string> = {
  hue_dimmer: 'Hue Dimmer',
  ikea_styrbar: 'IKEA STYRBAR',
  ikea_2button: 'IKEA 2-Button',
  ikea_5button: 'IKEA 5-Button',
  custom: 'Custom',
}

const PROFILE_OPTIONS: Array<{ value: Z2mSwitchProfile; label: string }> = [
  { value: 'hue_dimmer', label: 'Hue Dimmer (RWL020/021/022)' },
  { value: 'ikea_styrbar', label: 'IKEA STYRBAR (E2001/E2002)' },
  { value: 'ikea_2button', label: 'IKEA 2-Button (E1743/E2201/RODRET)' },
  { value: 'ikea_5button', label: 'IKEA 5-Button (E1524/E1810)' },
  { value: 'custom', label: 'Custom (Explicit Overrides Only)' },
]

const OPERATION_OPTIONS: Z2mSwitchOperation[] = [
  'turn_on',
  'turn_off',
  'toggle',
  'resume_schedule',
  'step_up',
  'step_down',
  'hold_up',
  'hold_down',
  'hold_stop',
  'turn_on_with_companions',
  'turn_off_with_companions',
  'toggle_with_companions',
  'ignore',
]

const PROFILE_DEFAULT_ACTIONS: Record<Z2mSwitchProfile, Record<string, Z2mSwitchOperation>> = {
  hue_dimmer: {
    on_press: 'turn_on',
    on_hold: 'turn_on_with_companions',
    off_press: 'turn_off',
    off_hold: 'turn_off_with_companions',
    up_press: 'step_up',
    up_hold: 'hold_up',
    down_press: 'step_down',
    down_hold: 'hold_down',
    on_press_release: 'hold_stop',
    on_hold_release: 'hold_stop',
    off_press_release: 'hold_stop',
    off_hold_release: 'hold_stop',
    up_press_release: 'hold_stop',
    up_hold_release: 'hold_stop',
    down_press_release: 'hold_stop',
    down_hold_release: 'hold_stop',
  },
  ikea_styrbar: {
    on: 'turn_on',
    off: 'turn_off',
    brightness_move_up: 'hold_up',
    brightness_move_down: 'hold_down',
    brightness_stop: 'hold_stop',
    arrow_right_click: 'step_up',
    arrow_left_click: 'step_down',
    arrow_right_hold: 'ignore',
    arrow_left_hold: 'ignore',
    arrow_right_release: 'hold_stop',
    arrow_left_release: 'hold_stop',
  },
  ikea_2button: {
    on: 'turn_on',
    off: 'turn_off',
    brightness_move_up: 'hold_up',
    brightness_move_down: 'hold_down',
    brightness_stop: 'hold_stop',
  },
  ikea_5button: {
    toggle: 'toggle',
    toggle_hold: 'toggle_with_companions',
    brightness_up_click: 'step_up',
    brightness_down_click: 'step_down',
    brightness_up_hold: 'hold_up',
    brightness_down_hold: 'hold_down',
    brightness_up_release: 'hold_stop',
    brightness_down_release: 'hold_stop',
    arrow_right_click: 'resume_schedule',
  },
  custom: {},
}

const COMMON_CUSTOM_ACTION_SUGGESTIONS: string[] = Array.from(
  new Set([
    ...Object.values(PROFILE_DEFAULT_ACTIONS).flatMap((m) => Object.keys(m)),
    'single',
    'double',
    'triple',
    'hold',
    'release',
    'arrow_left_click',
    'arrow_left_hold',
  ]),
)

const PROFILE_SUMMARY_MAPPINGS: Record<Z2mSwitchProfile, Record<string, Z2mSwitchOperation>> = {
  hue_dimmer: {
    on_press: 'turn_on',
    on_hold: 'turn_on_with_companions',
    off_press: 'turn_off',
    off_hold: 'turn_off_with_companions',
    up_press: 'step_up',
    up_hold: 'hold_up',
    down_press: 'step_down',
    down_hold: 'hold_down',
    '*_release': 'hold_stop',
  },
  ikea_styrbar: {
    on: 'turn_on',
    off: 'turn_off',
    brightness_move_up: 'hold_up',
    brightness_move_down: 'hold_down',
    brightness_stop: 'hold_stop',
    arrow_right_click: 'step_up',
    arrow_left_click: 'step_down',
  },
  ikea_2button: {
    on: 'turn_on',
    off: 'turn_off',
    brightness_move_up: 'hold_up',
    brightness_move_down: 'hold_down',
    brightness_stop: 'hold_stop',
  },
  ikea_5button: {
    toggle: 'toggle',
    toggle_hold: 'toggle_with_companions',
    brightness_up_click: 'step_up',
    brightness_down_click: 'step_down',
    brightness_up_hold: 'hold_up',
    brightness_down_hold: 'hold_down',
    arrow_right_click: 'resume_schedule',
  },
  custom: {},
}

const props = withDefaults(
  defineProps<{
    modelValue?: Z2mSwitchBinding[]
    roomName?: string
    availablePrograms?: string[]
  }>(),
  {
    modelValue: () => [],
    availablePrograms: () => [],
  },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: Z2mSwitchBinding[]): void
}>()

const bindings = computed(() => props.modelValue ?? [])

const isAddOpen = ref(false)
const searchQuery = ref('')
const selectedAreaId = ref<string | null>(null)
const manualTopic = ref('')
const manualProfile = ref<Z2mSwitchProfile>('custom')
const editingIndex = ref<number | null>(null)
const editingBinding = computed(() =>
  editingIndex.value !== null ? bindings.value[editingIndex.value] ?? null : null,
)
const showOverrides = ref(false)
const newOverrideAction = ref('')
const newOverrideOperation = ref<Z2mSwitchOperation>('resume_schedule')

const dropdownRef = ref<HTMLElement | null>(null)
const triggerBtnRef = ref<HTMLElement | null>(null)
const searchInputRef = ref<HTMLInputElement | null>(null)
const editorRef = ref<HTMLElement[] | HTMLElement | null>(null)

const areas = computed(() => entityService.getAllAreas())

const matchedRoomAreaId = computed(() => {
  if (!props.roomName) return null
  const normalizedRoom = props.roomName.toLowerCase().replace(/[^a-z0-9]/g, '_')
  const matchedArea = areas.value.find(
    (a) => a.area_id === normalizedRoom || a.name.toLowerCase() === props.roomName?.toLowerCase(),
  )
  return matchedArea ? matchedArea.area_id : null
})

const selectedAreaName = computed(() => {
  if (!selectedAreaId.value) return 'current filter'
  return areas.value.find((a) => a.area_id === selectedAreaId.value)?.name ?? selectedAreaId.value
})

const siblingPrograms = computed(() => {
  const current = (props.roomName ?? '').trim().toLowerCase()
  return props.availablePrograms.filter((name) => name.trim().toLowerCase() !== current)
})

const assignedTopics = computed(() => new Set(bindings.value.map((b) => b.topic)))

const allSwitches = computed(() => entityService.getAllZ2mSwitches())

const filteredSwitches = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  let list = [...allSwitches.value]

  // Search across all discovered devices regardless of area tab; use area filter when browsing
  if (query) {
    list = list.filter(
      (sw) =>
        sw.name.toLowerCase().includes(query) ||
        sw.topic.toLowerCase().includes(query) ||
        (sw.model && sw.model.toLowerCase().includes(query)) ||
        (sw.manufacturer && sw.manufacturer.toLowerCase().includes(query)) ||
        PROFILE_LABELS[sw.recommended_profile].toLowerCase().includes(query) ||
        (sw.area_name && sw.area_name.toLowerCase().includes(query)),
    )
  } else if (selectedAreaId.value) {
    list = list.filter((sw) => sw.area_id === selectedAreaId.value)
  }

  // Sort unassigned switches first, prioritizing devices in the active room's area
  const roomArea = matchedRoomAreaId.value
  list.sort((a, b) => {
    const aAssigned = assignedTopics.value.has(a.topic) ? 1 : 0
    const bAssigned = assignedTopics.value.has(b.topic) ? 1 : 0
    if (aAssigned !== bAssigned) return aAssigned - bAssigned

    const aInRoom = roomArea && a.area_id === roomArea ? 0 : 1
    const bInRoom = roomArea && b.area_id === roomArea ? 0 : 1
    if (aInRoom !== bInRoom) return aInRoom - bInRoom

    return a.name.localeCompare(b.name)
  })

  return list
})

const manualTopicError = computed(() => {
  const raw = manualTopic.value
  if (!raw.trim()) return ''
  if (raw.includes('+') || raw.includes('#')) {
    return 'MQTT wildcards (+ and #) are not allowed.'
  }
  if (/[\x00-\x1f\x7f]/.test(raw)) {
    return 'MQTT topic cannot contain control characters.'
  }
  const normalized = raw.trim().replace(/\/+$/, '')
  if (!normalized) return 'MQTT topic must not be empty.'
  if (assignedTopics.value.has(normalized)) {
    return 'This MQTT topic is already bound to this room.'
  }
  return ''
})

const canAddManualTopic = computed(() => {
  return manualTopic.value.trim().length > 0 && !manualTopicError.value
})

function toggleAddDropdown() {
  isAddOpen.value = !isAddOpen.value
  if (isAddOpen.value) {
    editingIndex.value = null
    searchQuery.value = ''
    selectedAreaId.value = null
    void nextTick(() => {
      searchInputRef.value?.focus()
    })
  }
}

function addDiscoveredSwitch(sw: DiscoveredZ2mSwitch) {
  if (assignedTopics.value.has(sw.topic)) return
  const next: Z2mSwitchBinding = {
    topic: sw.topic,
    profile: sw.recommended_profile,
    name: sw.name,
    device_id: sw.device_id,
    step: 10,
    hold_rate: 20,
    min_hold_brightness: 1,
    companion_programs: [],
  }
  emit('update:modelValue', [...bindings.value, next])
  isAddOpen.value = false
}

function addManualSwitch() {
  if (!canAddManualTopic.value) return
  const normalized = manualTopic.value.trim().replace(/\/+$/, '')
  const next: Z2mSwitchBinding = {
    topic: normalized,
    profile: manualProfile.value,
    step: 10,
    hold_rate: 20,
    min_hold_brightness: 1,
    companion_programs: [],
  }
  emit('update:modelValue', [...bindings.value, next])
  manualTopic.value = ''
  isAddOpen.value = false
}

function removeBinding(idx: number) {
  const next = bindings.value.filter((_, i) => i !== idx)
  if (editingIndex.value === idx) {
    editingIndex.value = null
  } else if (editingIndex.value !== null && editingIndex.value > idx) {
    editingIndex.value -= 1
  }
  emit('update:modelValue', next)
}

function toggleEditBinding(idx: number) {
  isAddOpen.value = false
  if (editingIndex.value === idx) {
    editingIndex.value = null
  } else {
    editingIndex.value = idx
    showOverrides.value = Boolean(
      bindings.value[idx]?.actions && Object.keys(bindings.value[idx].actions!).length > 0,
    )
  }
}

function updateBinding(idx: number, patch: Partial<Z2mSwitchBinding>) {
  const next = bindings.value.map((item, i) => (i === idx ? { ...item, ...patch } : item))
  emit('update:modelValue', next)
}

function updateNumericField(
  idx: number,
  field: 'step' | 'hold_rate' | 'min_hold_brightness',
  rawValue: string,
  min: number,
  max: number,
) {
  const parsed = Number(rawValue)
  if (!Number.isFinite(parsed)) return
  const clamped = Math.max(min, Math.min(max, Math.round(parsed)))
  updateBinding(idx, { [field]: clamped })
}

function isCompanionSelected(binding: Z2mSwitchBinding, progName: string): boolean {
  return (binding.companion_programs ?? []).includes(progName)
}

function toggleCompanion(idx: number, progName: string) {
  const current = bindings.value[idx]?.companion_programs ?? []
  const next = current.includes(progName)
    ? current.filter((p) => p !== progName)
    : [...current, progName]
  updateBinding(idx, { companion_programs: next })
}

function setActionOverride(idx: number, actionKey: string, op: Z2mSwitchOperation) {
  const binding = bindings.value[idx]
  if (!binding) return
  const existing = { ...(binding.actions ?? {}) }
  const defaultOp = PROFILE_DEFAULT_ACTIONS[binding.profile]?.[actionKey]
  if (defaultOp !== undefined && op === defaultOp) {
    delete existing[actionKey]
  } else {
    existing[actionKey] = op
  }
  updateBinding(idx, { actions: Object.keys(existing).length > 0 ? existing : undefined })
}

function getDefaultProfileActions(binding: Z2mSwitchBinding): Array<[string, Z2mSwitchOperation]> {
  return Object.entries(PROFILE_DEFAULT_ACTIONS[binding.profile] ?? {})
}

function getCustomExtraActions(binding: Z2mSwitchBinding): Array<[string, Z2mSwitchOperation]> {
  const defaults = PROFILE_DEFAULT_ACTIONS[binding.profile] ?? {}
  return Object.entries(binding.actions ?? {}).filter(([key]) => !(key in defaults))
}

function isActionOverridden(binding: Z2mSwitchBinding, actionKey: string): boolean {
  const defaultOp = PROFILE_DEFAULT_ACTIONS[binding.profile]?.[actionKey]
  const overrideOp = binding.actions?.[actionKey]
  return overrideOp !== undefined && overrideOp !== defaultOp
}

function addActionOverride(idx: number) {
  const normalized = newOverrideAction.value.trim().toLowerCase().replace(/-/g, '_')
  if (!normalized) return
  setActionOverride(idx, normalized, newOverrideOperation.value)
  newOverrideAction.value = ''
}

function removeActionOverride(idx: number, actionKey: string) {
  const existing = { ...(bindings.value[idx]?.actions ?? {}) }
  delete existing[actionKey]
  updateBinding(idx, { actions: Object.keys(existing).length > 0 ? existing : undefined })
}

function getEffectiveMappings(binding: Z2mSwitchBinding): Array<[string, Z2mSwitchOperation]> {
  const merged: Record<string, Z2mSwitchOperation> = {
    ...(PROFILE_SUMMARY_MAPPINGS[binding.profile] ?? {}),
    ...(binding.actions ?? {}),
  }
  return Object.entries(merged)
}

function getSwitchDisplayName(binding: Z2mSwitchBinding): string {
  if (binding.name) return binding.name
  const discovered = entityService.getZ2mSwitchByTopic(binding.topic)
  if (discovered?.name) return discovered.name
  const parts = binding.topic.split('/')
  return parts[parts.length - 1] || binding.topic
}

function handleClickOutside(event: MouseEvent) {
  const target = event.target as Node
  if (
    isAddOpen.value &&
    dropdownRef.value &&
    !dropdownRef.value.contains(target) &&
    triggerBtnRef.value &&
    !triggerBtnRef.value.contains(target)
  ) {
    isAddOpen.value = false
  }
  if (editingIndex.value !== null) {
    const editorEl = Array.isArray(editorRef.value) ? editorRef.value[0] : editorRef.value
    if (editorEl && !editorEl.contains(target)) {
      editingIndex.value = null
    }
  }
}

onMounted(() => {
  window.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  window.removeEventListener('click', handleClickOutside)
})
</script>
