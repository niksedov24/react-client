
import { Link } from 'react-router-dom'
import { useAppSelector } from '../../app/hooks'
import { selectCurrent } from '../../features/user/usersSlice'
import { Card, CardBody } from '@heroui/react'
import User from '../../components/user'

const Following = () => {
    const currentUser = useAppSelector(selectCurrent)


    if (!currentUser) {
        return null
    }

    return currentUser.following.length > 0 ? (
        <div className="gap-5 flex flex-col">
            {currentUser.following.map(user => (
                <Link key={user.following.id} to={`/users/${user.followingId}`}>
                    <Card>
                        <CardBody className="block">
                            <User
                                name={user.following.name ?? ""}
                                avatarUrl={user.following.avatarUrl}
                                description={user.following.email}
                            />
                        </CardBody>
                    </Card>
                </Link>
            ))}
        </div>
    ) : (
        <h2>Вы не подписаны </h2>
    )
}


export default Following