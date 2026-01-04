<template>
    <nav>
        <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/favorites">Favorites</a></li>
            <li><a href="/weekly-plan">Weekly Plan</a></li>
        </ul>
    </nav>
</template>
<script setup></script>
<style lang="scss" scoped> 
    nav {
        padding: 1rem;
    }
    ul {
        list-style: none;
        display: flex;
        flex-direction: column;
        gap: 1rem;
        margin: 0;
        padding: 0;
    }
    a {
        color: var(--color-text);
        text-decoration: none;
    }
</style>