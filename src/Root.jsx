import React from 'react';
import { Outlet } from 'react-router';
import Nav from './Componnt/Nav';
import Fotar from './Componnt/Fotar';

const Root = () => {
    return (
        <div>
           
            <Nav/>
           <Outlet></Outlet>
           <Fotar/>

        </div>
    );
};

export default Root;