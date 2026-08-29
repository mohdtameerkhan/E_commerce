// import { useSelector } from "react-redux";


export const CartItem = ({cartItems}) => {
//   const cartItems = useSelector((state) => state.cart.items);

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

      <h1 className="text-3xl font-bold text-center mb-10">
        Shopping Cart
      </h1>

    
        
        <div className="grid lg:grid-cols-3 gap-8">

          {/* Left Side */}

          <div className="lg:col-span-2 space-y-6">

            {cartItems.map((item) => (

              <div
                key={item.id}
                className="flex gap-6 bg-white rounded-xl shadow p-5"
              >

                <img
                  src={item.images[0]}
                  alt={item.name}
                  className="w-32 h-32 object-cover rounded-lg"
                />

                <div className="flex-1">

                  <h2 className="text-xl font-semibold">
                    {item.name}
                  </h2>

                  <p className="text-gray-500 mt-1">
                    {item.brand}
                  </p>

                  <p className="mt-2 text-lg font-bold">
                    ₹{item.price}
                  </p>

                  <div className="mt-4 flex items-center gap-3">

                    <button className="border w-8 h-8 rounded">
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button className="border w-8 h-8 rounded">
                      +
                    </button>

                    <button className="ml-6 text-red-500 hover:text-red-700">
                      Remove
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

          {/* Right Side */}

          <div className="bg-white shadow rounded-xl p-6 h-fit sticky top-24">

            <h2 className="text-2xl font-semibold mb-6">
              Order Summary
            </h2>

            <div className="space-y-4">

              <div className="flex justify-between">
                <span>Items</span>
                <span>{cartItems.length}</span>
              </div>

              <div className="flex justify-between">
                <span>Delivery</span>
                <span className="text-green-600">
                  FREE
                </span>
              </div>

              <hr />

              <div className="flex justify-between font-bold text-xl">
                <span>Total</span>
                <span>₹{Math.round(totalPrice)}</span>
              </div>

            </div>

            <button 
              className="w-full mt-6 bg-black text-white py-3 rounded-lg hover:bg-gray-800"
            >
              Proceed to Checkout
            </button>

          </div>

        </div>
      

    </div>
  );
};