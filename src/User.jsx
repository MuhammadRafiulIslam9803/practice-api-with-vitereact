

const User = ({users}) => {
    const {name , email, address}=users
    const {street, suite, city, zipcode}=address
    // console.log(users)
    return (
        <div className="card">
            <h5>Name : {name}</h5>
            <p>Email : {email}</p>  
            <p>Address : {street}, {suite}, {city}, {zipcode}</p>
        </div>
    );
};

export default User;