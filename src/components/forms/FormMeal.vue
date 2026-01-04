<template>
    <form @submit.prevent="handleSubmit">
        <InputComponent v-model="form.name" placeholder="Nombre del plato" />
        <InputComponent v-model="form.description" placeholder="Descripción" />
        <InputComponent v-model="form.date" placeholder="Fecha" type="date" />
        <ButtonComponent type="submit">
            <template #default>
                Añadir comida
            </template>
        </ButtonComponent>
    </form>
</template>
<script setup>
    import { reactive } from 'vue';

    import InputComponent from '@/components/forms/InputComponent.vue';
    import ButtonComponent from '@/components/forms/ButtonComponent.vue';

    const form = reactive({
    name: "",
    description: "",
    date: "",
    });

    const handleSubmit = () => {
        const payload = {
            name: form.name,
            description: form.description,
            date: form.date,
        };

        console.log("Enviando:", payload);

        form.name = "";
        form.description = "";
        form.date = "";
    }

</script>
<style lang="scss" scoped>
    form {
        display: flex;
        flex-direction: column;
        gap: 0.6rem;
    }
</style>
