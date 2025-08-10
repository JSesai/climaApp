import { useState, type ChangeEvent, type FormEvent } from 'react';
import { countries } from '../../data/countries';
import styles from './Form.module.css'
import type { SearchType } from '../../types';
import Alert from '../Alert/Alert';


type FormProps = {
    fetchWeather: (search: SearchType) => Promise<void>;
}


const Form = ({ fetchWeather,  }: FormProps) => {

    const [search, setSearch] = useState<SearchType>({
        city: '',
        country: ''

    });

    const [alert, setAlert] = useState('');


    const handleChange = (e: ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLSelectElement>) => {
        console.log({ [e.target.name]: e.target.value });

        setSearch({
            ...search,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (Object.values(search).includes('')) {
            setAlert('Hay campos vacios');
            return

        }

        fetchWeather(search)

    }

    return (
        <form onSubmit={handleSubmit} className={styles.form}>
            {alert && <Alert>{alert}</Alert>}
            <div className={styles.field}>
                <label htmlFor="cyty">Ciudad:</label>
                <input
                    id="city"
                    type="text"
                    name="city"
                    placeholder="Ciudad"
                    value={search.city}
                    onChange={handleChange}
                />

            </div>

            <div className={styles.field}>
                <label htmlFor="country">Pais</label>
                <select id='country' name='country' value={search.country} onChange={handleChange} >
                    <option value="">--seleccione un País</option>
                    {
                        countries.map(countrie => (
                            <option key={countrie.code} value={countrie.code}>{countrie.name}</option>
                        ))
                    }

                </select>
            </div>

            <input className={styles.submit} type="submit" value="Consultar clima" />

        </form>
    )
}

export default Form

