import classes from './PriceItem.module.css';
type PriceRowProps = {
    size:string,
    description:string,
    price:number
}
export default function PriceRow({size, description, price}:PriceRowProps){
    return (<div className={classes.row}>
        <div className={classes.size}>
            <span>{size}</span>
            ({description})
        </div>
        <div className={classes.price}>
            fra <span>{price} kr.</span>
        </div>
    </div>);
}