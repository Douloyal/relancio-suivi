import {createFileRoute,redirect} from '@tanstack/react-router';
export const Route=createFileRoute('/accueil')({beforeLoad:()=>{throw redirect({to:'/',statusCode:301});}});
