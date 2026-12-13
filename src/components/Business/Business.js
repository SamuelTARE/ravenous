import styles from './Business.module.css';

const business = {
  imageSrc: `${process.env.PUBLIC_URL}/logo512.png`,
  name: 'MarginOtto Pizzeria',
  address: '1010 Paddington Way',
  city: 'Flavortown',
  state: 'NY',
  zipCode: '10101',
  category: 'Italian',
  rating: 4.5,
  reviewCount: 90,
};

function Business() {
  return (
    <div className={styles.business}>
      <img className={styles.image} src={business.imageSrc} alt={business.name} />
      <h2 className={styles.name}>{business.name}</h2>
      <div className={styles.info}>
        <div>
          <p>{business.address}</p>
          <p>{business.city}</p>
          <p>
            {business.state} {business.zipCode}
          </p>
        </div>
        <div className={styles.reviews}>
          <p className={styles.category}>{business.category}</p>
          <p className={styles.rating}>{business.rating} stars</p>
          <p>{business.reviewCount} reviews</p>
        </div>
      </div>
    </div>
  );
}

export default Business;
