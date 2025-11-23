import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { Login } from './login/login';
import { About } from './about/about';
import { Details } from './details/details';
import { List } from './list/list';



export const routes: Routes = [

  {
    path:'',
    redirectTo:'login',
    pathMatch:'full'

  },

{
  path:'login',
  component:Login

},

{
  path:'about',
  component:About,

},
{
  path:'details',
  component:Details
},
{
  path:'List',
  component:List
}


];
