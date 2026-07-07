import { CRUD_client } from '@/lib/crud_database';

interface Product {
  id: number;
  name: string;
  price: number;
  is_stock: boolean | null;
  map_location: string | null;
}

async function getProducts(): Promise<Product[]> {
  const { data, error } = await CRUD_client.from('products').select('*');
  if (error) {
    console.error('Error fetching products:', error);
    return [];
  }
  return data || [];
}

export default async function Home() {
  const products = await getProducts();

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-8">Products</h1>
      <div className="aspect-video max-w-4xl">
        <iframe
          width="560"
          height="315"
          src="https://www.youtube.com/embed/tpl0tHpyG30"
          title="YouTube video player"
          allowFullScreen
        />
      </div>
      <img
        src="https://www.ict.up.ac.th/front/template/default/assets/img/static/brand.png"
        alt="ICT UP"
        width="300"
      />

      {products.length === 0 ? (
        <p className="text-gray-500">No products found.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <div
              key={product.id}
              className="border rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <h2 className="text-xl font-semibold mb-2">{product.name}</h2>
              <p className="text-2xl font-bold text-green-600 mb-3">
                ${Number(product.price).toFixed(2)}
              </p>
              <div className="space-y-1 text-sm text-gray-600">
                <p>
                  <span className="font-medium">Stock:</span>{' '}
                  <span
                    className={
                      product.is_stock ? 'text-green-600' : 'text-red-600'
                    }
                  >
                    {product.is_stock ? 'Available' : 'Out of stock'}
                  </span>
                </p>
                {product.map_location && (
                  <p>
                    <span className="font-medium">Location:</span>{' '}
                    {product.map_location}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
