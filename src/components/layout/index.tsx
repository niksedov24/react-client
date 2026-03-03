
import { Outlet, useNavigate } from 'react-router-dom'
import Container from '../container'
import Header from '../header'
import NavBar from '../nav-bar'

import { selectIsAuthenticated, selectUser } from '../../features/user/usersSlice'
import { useAppSelector } from '../../app/hooks'
import { useEffect } from 'react'
import Profile from '../profile'

const Layout = () => {
    const isAuthenticated = useAppSelector(selectIsAuthenticated)
    const user = useAppSelector(selectUser)
    const navigate = useNavigate()


    useEffect(() => {
        if (!isAuthenticated) {
            navigate("/auth")
        }
    }, [])

    return (
        <>
            <Header />
            <Container>
                <div className="shrink-0 p-4">
                    <NavBar />
                </div>
                <div className='min-w-0 flex-1 p-4'>
                    <Outlet />
                </div>
                <div className="shrink-0 p-4">
                    <div className="flex-col flex gap-5">
                        {!user && <Profile />}
                    </div>
                </div>
            </Container>
        </>
    )
}

export default Layout