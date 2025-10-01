<template>
  <div>
    <h1>Cooperativa de Taxis - Registro de Choferes</h1>
    <FormTaxi @updated="refreshChoferes" />
    <ChoferList :choferes="choferes" @edit="editChofer" @delete="deleteChofer"/>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import FormTaxi from './components/FormTaxi.vue';
import ChoferList from './components/ChoferList.vue';

export default {
  components: { FormTaxi, ChoferList },
  setup() {
    const choferes = ref([]);

    const loadChoferes = async () => {
      const res = await axios.get('http://localhost:3000/choferes');
      choferes.value = res.data;
    };

    const refreshChoferes = loadChoferes;

    const editChofer = async (dni, data) => {
      await axios.put(`http://localhost:3000/choferes/${dni}`, data);
      loadChoferes();
    };

    const deleteChofer = async (dni) => {
      await axios.delete(`http://localhost:3000/choferes/${dni}`);
      loadChoferes();
    };

    onMounted(loadChoferes);

    return { choferes, refreshChoferes, editChofer, deleteChofer };
  }
};
</script>

<style>
body { font-family: Arial, sans-serif; background: #000000ff; }
h1 { text-align: center; color: #333; margin-bottom: 20px; }
</style>
