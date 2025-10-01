<template>
  <div class="list-container">
    <h3>Choferes Registrados</h3>
    <table>
      <thead>
        <tr>
          <th>DNI</th>
          <th>Nombres</th>
          <th>Apellidos</th>
          <th>Género</th>
          <th>Ciudad</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="chofer in choferes" :key="chofer.dni">
          <td>{{ chofer.dni }}</td>
          <td>{{ chofer.nombres }}</td>
          <td>{{ chofer.apellidos }}</td>
          <td>{{ chofer.genero }}</td>
          <td>{{ chofer.ciudad }}</td>
          <td>
            <button @click="$emit('edit', chofer.dni, chofer)">Editar</button>
            <button @click="$emit('delete', chofer.dni)">Eliminar</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
export default {
  props: ['choferes'],
  emits: ['edit','delete']
};
</script>

<style>
.list-container { max-width: 700px; margin: 30px auto; }
table { width: 100%; border-collapse: collapse; }
th, td { padding: 10px; border: 1px solid #000000ff; text-align: center; }
th { background-color: #ffc107; color: #000000ff; }
button { padding: 5px 10px; margin: 0 3px; border: none; border-radius: 4px; cursor: pointer; }
button:first-of-type { background-color: #17a2b8; color: #000000ff; }
button:first-of-type:hover { background-color: #138496; }
button:last-of-type { background-color: #dc3545; color: #000000ff; }
button:last-of-type:hover { background-color: #c82333; }
</style>
