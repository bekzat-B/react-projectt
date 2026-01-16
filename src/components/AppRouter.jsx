import React, { useContext } from 'react';
import { BrowserRouter, Route, Link, Switch, Redirect } from "react-router-dom";
import About from '../pages/About';
import Posts from '../pages/Posts';
import Error from '../pages/Error';
import PostIdPage from '../pages/PostIdPage';
import {publicRoutes, privateRoutes} from '../router';
import { AuthContext } from '../context';

const AppRouter = () => {
    const {isAuth, isloading} = useContext(AuthContext);
    console.log(isAuth)

    if (isloading) {
        return <loader/>
    }

    return (
        isAuth 
            ?
            <Switch>
                {privateRoutes.map(route =>
                    <Route 
                        component={route.component} 
                        path={route.path} 
                        exact={route.exact}
                        key={route.path}
                    />
                )}
                <Redirect to='/posts'/>
            </Switch>
            : 
            <Switch>
                {publicRoutes.map(route =>
                    <Route 
                        component={route.component} 
                        path={route.path} 
                        exact={route.exact}
                        key={route.path}
                    />
                )}
            <Redirect to='/Login'/>
        </Switch>
    );
};

export default AppRouter;
