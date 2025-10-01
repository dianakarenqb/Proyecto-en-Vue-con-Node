<template>
  <div class="form-container">
    <h2>{{ isEdit ? 'Editar Chofer' : 'Registrar Chofer' }}</h2>
    <form @submit.prevent="handleSubmit">
      <div><label>DNI:</label>
        <input type="text" v-model="form.dni" :disabled="isEdit"/>
        <span class="error">{{ errors.dni }}</span>
      </div>
      <div><label>Nombres:</label>
        <input type="text" v-model="form.nombres"/>
        <span class="error">{{ errors.nombres }}</span>
      </div>
      <div><label>Apellidos:</label>
        <input type="text" v-model="form.apellidos"/>
        <span class="error">{{ errors.apellidos }}</span>
      </div>
      <div><label>Fecha de Nacimiento:</label>
        <input type="date" v-model="form.fechaNacimiento"/>
        <span class="error">{{ errors.fechaNacimiento }}</span>
      </div>
      <div><label>Género:</label>
        <input type="radio" value="Masculino" v-model="form.genero"/> Masculino
        <input type="radio" value="Femenino" v-model="form.genero"/> Femenino
        <span class="error">{{ errors.genero }}</span>
      </div>
      <div><label>Ciudad:</label>
        <select v-model="form.ciudad">
          <option disabled value="">Seleccione ciudad</option>
          <option>Quito</option>
          <option>Guayaquil</option>
          <option>Cuenca</option>
        </select>
        <span class="error">{{ errors.ciudad }}</span>
      </div>
      <button type="submit">{{ isEdit ? 'Actualizar' : 'Registrar' }}</button>
      <button type="button" v-if="isEdit" @click="cancelEdit">Cancelar</button>
    </form>
  </div>
</template>

<script>
import { ref, reactive } from 'vue';
import axios from 'axios';

export default {
  props: ['editData'],
  emits: ['updated'],
  setup(_, { emit }) {
    const isEdit = ref(false);
    const form = reactive({ dni: '', nombres: '', apellidos: '', fechaNacimiento: '', genero: '', ciudad: '' });
    const errors = reactive({});

    const validate = () => {
      Object.keys(errors).forEach(k => errors[k] = '');
      if (!form.dni) errors.dni = 'DNI obligatorio';
      if (!form.nombres) errors.nombres = 'Nombres obligatorios';
      if (!form.apellidos) errors.apellidos = 'Apellidos obligatorios';
      if (!form.fechaNacimiento) errors.fechaNacimiento = 'Fecha obligatoria';
      if (!form.genero) errors.genero = 'Género obligatorio';
      if (!form.ciudad) errors.ciudad = 'Ciudad obligatoria';
      return Object.keys(errors).every(k => !errors[k]);
    };

    const handleSubmit = async () => {
      if (!validate()) return;

      try {
        if (isEdit.value) {
          await axios.put(`http://localhost:3000/choferes/${form.dni}`, form);
        } else {
          await axios.post('http://localhost:3000/choferes', form);
        }
        emit('updated');
        Object.keys(form).forEach(k => form[k] = '');
        isEdit.value = false;
      } catch (err) {
        if (err.response) alert(err.response.data.error);
      }
    };

    const cancelEdit = () => {
      Object.keys(form).forEach(k => form[k] = '');
      isEdit.value = false;
    };

    return { form, errors, handleSubmit, isEdit, cancelEdit };
  }
};
</script>

<style>
:root { color: black}
.form-container { max-width: 500px; margin: auto; background: #000000ff; padding: 20px; border-radius: 8px; box-shadow: 0px 0px 10px rgba(0,0,0,0.1); }
form div { margin-bottom: 12px; }
label { display: block; margin-bottom: 4px; font-weight: bold; }
input, select { width: 100%; padding: 6px; border-radius: 4px; border: 1px solid #000000ff; }
button { margin-top: 10px; padding: 8px 12px; border: none; border-radius: 4px; background-color: #ffc107; color: #000000ff; cursor: pointer; }
button:hover { background-color: #e0a800; }
.error { color: red; font-size: 0.8rem; }
</style>
