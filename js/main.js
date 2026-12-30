//Creamos la clase producto y despues hacemos una lista de productos para poder manipularlos y mostrarlos en el html 
class Producto{
    constructor(id, nombre, precio, stock){
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
    }
}

const productos = [
    new Producto(1, "Mouse", 1500, 10),
    new Producto(2, "Teclado", 2500, 5),
    new Producto(3, "Monitor", 10000, 2),
    new Producto(4, "Auriculares", 3000, 8),
    new Producto(5, "Webcam", 5000, 4),
    new Producto(6, "Parlantes", 4000, 6),
    new Producto(7, "Microfonos", 20000, 3)
]

//busacamos el contenedor de la pagina (son los div al final de la pagina)
const contenedor = document.querySelector("#contenedor")

function mostrarProductos(lista){
    contenedor.innerHTML = ""

    lista.forEach(producto => {
        contenedor.innerHTML += `
        <div class = "card">
            <h3>${producto.nombre}</h3>
            <p>$${producto.precio}</p>
            <button class="btn btn-eliminar" id="${producto.id}">Eliminar</button>        
        </div>`
    })
}

mostrarProductos(productos)

const mensaje = document.querySelector("#mensaje")

function mostrarMensaje(texto){
    mensaje.textContent = texto
}

const formulario = document.querySelector("#formulario")
const f_nombre = document.querySelector("#nombre")
const f_precio = document.querySelector("#precio")

//boton agregar
formulario.addEventListener("submit", (event) =>{
    event.preventDefault()

    const nombre = f_nombre.value //guarda en una cte lo que escribio el usuario
    const precio = Number(f_precio.value)

    const nuevoProducto = new Producto(Date.now(), nombre, precio, 1)
    productos.push(nuevoProducto)

    buscador.value=""
    mostrarProductos(productos)
    mostrarMensaje(`Agregaste ${nombre}`)
    formulario.reset()
})

//boton eliminar
contenedor.addEventListener("click", (event)=>{
    if (event.target.className === "btn btn-eliminar"){
        const id = Number(event.target.id)
        const posicion = productos.findIndex(producto => producto.id ===id)
        const nombre = productos[posicion].nombre

        productos.splice(posicion,1)
        buscador.value=""
        mostrarProductos(productos)
        mostrarMensaje(`Eliminaste ${nombre}`)
    }
})

//buscador
const buscador = document.querySelector("#buscador")

buscador.addEventListener("keyup", () => {
    const texto = buscador.value.toLowerCase()
    const encontrados = productos.filter(producto =>
        producto.nombre.toLowerCase().includes(texto)
    )
    mostrarProductos(encontrados)
})
