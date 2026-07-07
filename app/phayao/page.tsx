import { Comcamp_client } from '@/lib/comcamp_database';

interface Phayoa {
  id: number;
  att_name_th: string;
  province_name_th: string;
  att_remark: string;
  att_location: string;
}

async function getPhayoa(): Promise<Phayoa[]> {
  const { data, error } = await Comcamp_client.from('phayao').select('*');
  if (error) {
    console.error('Error fetching phayoa:', error);
    return [];
  }
  return data || [];
}

export default async function PhayaoPage() {
  const items = await getPhayoa();

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-8">Phayao Data</h1>

      {items.length === 0 ? (
        <p className="text-gray-500">No data found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-100">
                {Object.keys(items[0]).map((key) => (
                  <th
                    key={key}
                    className="border border-gray-300 px-4 py-2 text-left font-semibold"
                  >
                    {key}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {items.map((item, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  {Object.values(item).map((value, i) => (
                    <td key={i} className="border border-gray-300 px-4 py-2">
                      {value === null ? (
                        <span className="text-gray-400">-</span>
                      ) : typeof value === 'boolean' ? (
                        value ? (
                          'Yes'
                        ) : (
                          'No'
                        )
                      ) : (
                        String(value)
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
