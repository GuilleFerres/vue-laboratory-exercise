<template>
    <button :type="props.type">
        <slot></slot>
    </button>
</template>
<script setup>
    import { defineProps } from 'vue';
    const props = defineProps({
        type: {
            type: String,
            default: 'button'
        }
    });
</script>
<style lang="scss" scoped>
    button {
        padding: 8px 16px;
        background-color: #42b983;
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
    }
</style>