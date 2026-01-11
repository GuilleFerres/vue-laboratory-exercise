<template>
    <aside>
        <NavbarComponent></NavbarComponent>
        <FormMeal />
    </aside>
</template>
<script setup>
    import FormMeal from '@/components/forms/FormMeal.vue';
    import NavbarComponent from '@/components/NavbarComponent.vue';
</script>
<style scoped>
aside {
    width: 250px;
    padding: 1rem;
    border-right: 1px solid var(--color-border);
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    gap: 2rem;
}
</style>