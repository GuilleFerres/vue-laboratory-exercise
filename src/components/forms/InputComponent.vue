<template>
    <label v-if="label" class="field">
        <span>{{ label }}</span>

        <input
            :type="type"
            v-model="model"
            v-bind="$attrs"
            @input="$emit('update:modelValue', $event.target.value)"
        />
    </label>
    <input v-else 
        :type="type" 
        :placeholder="placeholder" 
        v-bind="$attrs" 
        @input="$emit('update:modelValue', $event.target.value)" />
</template>
<script setup>
import { defineProps, defineModel } from 'vue';

const props = defineProps({
    type: {
        type: String,
        default: 'text'
    },
    placeholder: {
        type: String,
        default: ''
    },
    label: {
        type: String,
        default: ''
    }
});

const model = defineModel({ type: String, default: "" });
defineEmits(["update:modelValue"]);
</script>
<style lang="scss" scoped>
input {
    padding: 8px;
    border: 1px solid #ccc;
    border-radius: 4px;
    width: 100%;
    box-sizing: border-box;
}
</style>