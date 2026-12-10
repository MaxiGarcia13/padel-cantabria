<script setup lang="ts">
import { TableHead, TableHeader, TableRow } from '@/components/ui/table';
</script>

<template>
  <TableHeader>
    <TableRow>
      <TableHead class="sticky left-0 z-20 w-12 bg-surface text-center">
        Pos.
      </TableHead>
      <TableHead class="max-w-56 min-w-45">
        Jugador
      </TableHead>
      <TableHead class="max-w-56 min-w-40">
        Equipo
      </TableHead>
      <TableHead class="max-w-40 min-w-28">
        Grupo
      </TableHead>
      <TableHead class="text-center">
        Puntos
      </TableHead>
    </TableRow>
  </TableHeader>
</template>
