import { Link, useLoaderData, type ActionFunctionArgs } from "react-router-dom";
import { changeAvailability, getAllProducts } from "../services/ProductService";
import type { TProduct } from "../types";
import ProductDetails from "../components/ProductDetails";

//Se carga antes del componente
export async function loader() {
  //console.log('Desdeloader')
  const products = await getAllProducts();
  return products
}

export async function action({ request }: ActionFunctionArgs) {
  const data = Object.fromEntries(await request.formData())

  if(!Object.values(data).includes('')){
    await changeAvailability(Number(data.id))
  }
  //console.log(data)
}

export default function Products() {
  const products = useLoaderData() as TProduct[];

  return (
    <>
      <div className="flex justify-between">
        <h2 className="text-4xl font-black text-slate-500" >Productos</h2>
        <Link
          to="productos/nuevo"
          className="rounded-md bg-indigo-600 p-3 text-sm font-bold text-white shadow-sm hover:bg-indigo-500"
        >
          Agregar Producto
        </Link>

      </div>

      <div className="p-2">
        <table className="w-full mt-5 table-auto">
          <thead className="bg-slate-800 text-white">
            <tr>
              <th className="p-2">Producto</th>
              <th className="p-2">Precio</th>
              <th className="p-2">Disponibilidad</th>
              <th className="p-2">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (<ProductDetails product={p} key={p.id} />))}

          </tbody>
        </table>
      </div>
    </>
  )
}
