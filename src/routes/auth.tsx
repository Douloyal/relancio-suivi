import {createFileRoute} from '@tanstack/react-router';
import {head} from '@/lib/crm';
import {AuthPage} from '@/components/relancio/auth';
export const Route=createFileRoute('/auth')({head:()=>head('Connexion','Connectez-vous ou créez votre espace Relancio pour gérer vos prospects en toute sécurité.'),component:AuthPage});
