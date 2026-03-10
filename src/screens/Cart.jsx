
export default function Cart({ cart }) {
    return(
        <div className="pt-32 px-6">
            <h1 className="text-4xl font-bold text-gray-900">Carrito de Compras</h1>
            <ul>
                <li>
                    {cart.map((item) => (
                        <div key={item.id}>
                            <h2>{item.title}</h2>
                        </div>
                    ))}
                </li>
            </ul>
            
        </div>
    );
}