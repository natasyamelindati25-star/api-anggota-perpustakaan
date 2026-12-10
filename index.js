const anggotaId = '4'; // Sesuaikan dengan id_anggota yang ingin dihapus

fetch(`http://localhost:3000/anggota/${anggotaId}`, {
  method: 'DELETE'
})
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error('Error:', error));