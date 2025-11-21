function agregarProducto() {
  let nombre = document.getElementById("nombre").value;
  let cantidad = parseInt(document.getElementById("cantidad").value);

  if (!nombre || cantidad < 0) return alert("Datos inválidos");

  db.collection("productos").add({
    nombre: nombre,
    cantidad: cantidad
  });
  
  document.getElementById("nombre").value = "";
  document.getElementById("cantidad").value = "";
}

db.collection("productos").onSnapshot(snapshot => {
  let lista = document.getElementById("lista");
  lista.innerHTML = "";

  snapshot.forEach(doc => {
    let data = doc.data();
    lista.innerHTML += `
      <tr>
        <td>${data.nombre}</td>
        <td>${data.cantidad}</td>
        <td><button onclick="eliminar('${doc.id}')">Borrar</button></td>
      </tr>
    `;
  });
});

function eliminar(id) {
  db.collection("productos").doc(id).delete();
}
