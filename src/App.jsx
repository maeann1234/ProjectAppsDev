import './App.css';
import ProductCard from './ProductCard';

function App() {
  const products = [
    {
      image: 'https://down-ph.img.susercontent.com/file/ph-11134207-7ra0r-mbz5cppeez3vf2.webp',
      name: 'Rice Cooker',
      price: 595,
      description: 'Gold Star Electric Rice Cooker 1.5L 4L 6L Multifuncional Home Cooking 220V',
    },
    {
      image: 'https://down-ph.img.susercontent.com/file/ph-11134207-7rasl-m1sap3zsq1tq0e.webp',
      name: 'Food Processor',
      price: 979,
      description: 'Electric Food Processor 400W 2 Speed 2.8L Capacity Multifunctional Meat Grinder Chopper',
    },
    {
      image: 'https://down-ph.img.susercontent.com/file/ph-11134201-7rasg-m8zmm1ovgaibe6.webp',
      name: 'Tower Fan',
      price: 1299,
      description: 'Tough Mama NTMTF32-1 Tower Fan 32” Tall 3-speed with Oscillating Function smooth & gentle wind flow',
    },
    {
      image: 'https://down-ph.img.susercontent.com/file/ph-11134207-7rasb-m9k28wczd2tp55.webp',
      name: 'Induction Cooker',
      price: 759,
      description: 'Gold Star 3500W Multifunctional Induction Cooker Inverter Energy-Saving Electric Cooker Stove 220V',
    },
    {
      image: 'https://down-ph.img.susercontent.com/file/ph-11134207-7rask-m8k8paxuift9fc.webp',
      name: 'Spin Dryer',
      price: 2599,
      description: 'Astron SP7585 Spin Dryer - Gray | 7.5kg Capacity | Low Noise | Quick Dry | Rust Proof',
    },
    {
      image: 'https://down-ph.img.susercontent.com/file/ph-11134207-7r98o-lx2ekw06cz8hae.webp',
      name: 'Vacuum Cleaner',
      price: 1099,
      description: 'Dreepor Vacuum Strong Suction Vacuum Cleaner Household Handheld Cleaning Low Noise Cleaner',
    }
  ];

  return (
    <div className="App">
      <h1>Home Appliances</h1>
      <div className="product-grid">
        {products.map(function (item, index) {
          return (
            <ProductCard
              key={index}
              image={item.image}
              name={item.name}
              price={item.price}
              description={item.description}
            />
          );
        })}
      </div>
    </div>
  );
}

export default App;
