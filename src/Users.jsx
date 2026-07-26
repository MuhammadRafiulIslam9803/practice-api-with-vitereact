import { use } from "react"
import User from "./User"

export default function Users({ usersData }) {
    const users = use(usersData)
    console.log(users)

    return (
        <div>
            <h4>Showing All of my users</h4>
            <div className="display">
                {
                    users.map((users) => (
                        <User key={users.id} users={users}></User>
                    ))
                }
            </div>
        </div>
    )
}