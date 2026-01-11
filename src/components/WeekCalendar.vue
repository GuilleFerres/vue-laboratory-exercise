<template>
  <section class="week-calendar">
    <header class="week-header">
      <button type="button" @click="prevWeek">← Semana anterior</button>

      <div class="range">
        <strong>{{ rangeLabel }}</strong>
      </div>

      <button type="button" @click="nextWeek">Semana siguiente →</button>
    </header>

    <div class="week-grid">
      <div
        v-for="day in weekDays"
        :key="day.toISOString()"
        class="day"
        :class="{ today: isToday(day) }"
      >
        <div class="dow">{{ formatDow(day) }}</div>
        <div class="date">{{ formatDayNumber(day) }}</div>
        <div class="month">{{ formatMonth(day) }}</div>
      </div>
    </div>
  </section>
</template>
<script setup lang="ts">
import { computed, ref } from "vue";

function atNoon(d: Date) {
  const x = new Date(d);
  x.setHours(12, 0, 0, 0);
  return x;
}

function addDays(d: Date, days: number) {
  const x = atNoon(d);
  x.setDate(x.getDate() + days);
  return x;
}

function startOfWeekMonday(d: Date) {
  // Lunes = 0, ..., Domingo = 6
  const x = atNoon(d);
  const jsDay = x.getDay(); // 0=Dom,1=Lun,...6=Sáb
  const mondayIndex = (jsDay + 6) % 7; // convierte para que Lun=0
  return addDays(x, -mondayIndex);
}

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

const es = "es-ES";
function fmt(d: Date, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat(es, options).format(d);
}

const anchorDate = ref<Date>(atNoon(new Date()));

const weekStart = computed(() => startOfWeekMonday(anchorDate.value));
const weekDays = computed(() =>
  Array.from({ length: 7 }, (_, i) => addDays(weekStart.value, i))
);
const weekEnd = computed(() => weekDays.value[6]);

const rangeLabel = computed(() => {
  const start = fmt(weekStart.value, { day: "numeric", month: "short", year: "numeric" });
  const end = fmt(weekEnd.value, { day: "numeric", month: "short", year: "numeric" });
  return `Del ${start} al ${end}`;
});

function prevWeek() {
  anchorDate.value = addDays(anchorDate.value, -7);
}
function nextWeek() {
  anchorDate.value = addDays(anchorDate.value, 7);
}


function formatDow(d: Date) {
  return fmt(d, { weekday: "short" });
}
function formatDayNumber(d: Date) {
  return fmt(d, { day: "numeric" });
}
function formatMonth(d: Date) {
  return fmt(d, { month: "short" });
}
function isToday(d: Date) {
  return isSameDay(d, new Date());
}
</script>

<style scoped>
.week-calendar {
  max-width: 900px;
  margin: 0 auto;
  padding: 16px;
}

.week-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
}

.week-header button {
  padding: 8px 12px;
  border-radius: 10px;
  border: 1px solid #ddd;
  background: white;
  cursor: pointer;
}

.range {
  text-align: center;
}

.week-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 10px;
}

.day {
  border: 1px solid #eee;
  border-radius: 14px;
  padding: 10px;
  min-height: 90px;
}

.day.today {
  border-color: #999;
}

.dow {
  font-size: 12px;
  opacity: 0.7;
  text-transform: capitalize;
}

.date {
  font-size: 22px;
  font-weight: 700;
  margin-top: 6px;
}

.month {
  font-size: 12px;
  opacity: 0.7;
  text-transform: capitalize;
}
</style>