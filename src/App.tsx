import { CSSProperties } from 'react';

const getProducts = async () => await Promise.resolve([{ id: 1 }, { id: 2 }]);

export default function App() {
  const products = await getProducts();

  return (
    <div style={flexStyle}>
      {products.map((product) => (
        <span>{x.id}</span>
      ))}
    </div>
  );
}

const flexStyle: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  rowGap: 12,
};
