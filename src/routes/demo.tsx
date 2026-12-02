import {createFileRoute} from '@tanstack/react-router';
import {useState} from 'react';
import {Dashboard} from '@/components/relancio/dashboard';
import {head} from '@/lib/crm';
import {demoData} from '@/lib/demo';
export const Route=createFileRoute('/demo')({head:()=>head('Démo Relancio · Tableau de bord','Explorez le tableau de bord de démonstration Relancio avec des prospects, devis et relances d’exemple.'),component:Demo});
function Demo(){const [data]=useState(()=>demoData());return <Dashboard data={data} demo/>;}
