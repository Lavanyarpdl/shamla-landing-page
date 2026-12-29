import './styles.css';
import { buildApp } from './app';

buildApp(document.getElementById('root').hasChildNodes()).mount('#root');
