import Business from '../Business/Business';
import styles from './BusinessList.module.css';

const imageSrc = `${process.env.PUBLIC_URL}/logo512.png`;

const businesses = [
  {
    id: 1,
    imageSrc,
    name: 'Hotdog do Bacana',
    address: 'Sol nascente',
    city: 'Ceilândia',
    state: 'DF',
    zipCode: '10101',
    category: 'Fast',
    rating: 4.5,
    reviewCount: 900,
  },
  {
    id: 2,
    imageSrc,
    name: 'MarginOtto Pizzeria',
    address: '1010 Paddington Way',
    city: 'Flavortown',
    state: 'NY',
    zipCode: '10101',
    category: 'Italian',
    rating: 4.0,
    reviewCount: 90,
  },
  {
    id: 3,
    imageSrc,
    name: 'Cantinho do Sabor',
    address: 'QNM 12',
    city: 'Taguatinga',
    state: 'DF',
    zipCode: '72000',
    category: 'Brazilian',
    rating: 4.8,
    reviewCount: 320,
  },
];

function BusinessList() {
  return (
    <div className={styles.businessList}>
      {businesses.map((business) => (
        <Business key={business.id} business={business} />
      ))}
    </div>
  );
}

export default BusinessList;
