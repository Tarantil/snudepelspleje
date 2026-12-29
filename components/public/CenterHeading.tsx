import classes from './CenterHeading.module.css';
type CenterHeadingProps={
    children:React.ReactNode
}
export default function CenterHeading({children}:CenterHeadingProps){
    return (
        <div className={classes.head}>
            {children}
        </div>
    );
}