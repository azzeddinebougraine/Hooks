import { useState, useActionState } from 'react';
import { useFormStatus } from 'react-dom';

async function submitForm(previousState, formData) {

    await new Promise(resolve => setTimeout(resolve, 1500));

    console.log('Données du formulaire :', formData);

    return 'Formulaire envoyé avec succès !';
}

function BoutonEnvoyer() {

    const { pending } = useFormStatus();

    return (
        <button type="submit" disabled={pending}>
            {pending ? 'Envoi en cours...' : 'Envoyer'}
        </button>
    );
}

export function ComplexFormHook() {

    const [formData, setFormData] = useState({
        nom: '',
        prenom: '',
        email: '',
        age: '',
        motDePasse: ''
    });

    const [state, formAction] = useActionState(
        submitForm,
        ''
    );

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    return (
        <form action={formAction}>

            <h2>Formulaire d'inscription</h2>

            <label>Nom :</label>
            <input type="text" name="nom" value={formData.nom} onChange={handleChange} />
            <br />

            <label>Prénom :</label>
            <input type="text" name="prenom" value={formData.prenom} onChange={handleChange} />
            <br />

            <label>Email :</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} />
            <br />

            <label>Âge :</label>
            <input type="number" name="age" value={formData.age} onChange={handleChange} />
            <br />

            <label>Mot de passe :</label>
            <input type="password" name="motDePasse" value={formData.motDePasse}
                onChange={handleChange} />

            <br />

            <BoutonEnvoyer />

            <p>{state}</p>

        </form>
    );
}