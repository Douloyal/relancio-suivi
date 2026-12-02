import {createFileRoute,useNavigate} from '@tanstack/react-router';
import {useEffect,useState} from 'react';
import {Dashboard} from '@/components/relancio/dashboard';
import {head} from '@/lib/crm';
import {demoData} from '@/lib/demo';
import {useSession} from '@/lib/session';
export const Route=createFileRoute('/')({head:()=>head('Relancio, votre espace commercial','Découvrez Relancio : suivez vos prospects, devis et relances avec un espace commercial simple et efficace.'),component:Index});
function Index(){const [data]=useState(()=>demoData());const user=useSession();const nav=useNavigate();useEffect(()=>{if(user)nav({to:'/dashboard',replace:true});},[user,nav]);return <Dashboard data={data} demo/>;}
