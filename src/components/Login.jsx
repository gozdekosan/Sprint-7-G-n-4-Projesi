import {Button, Form, FormGroup,FormFeedback, Input, Label,Card,CardBody, CardHeader} from 'reactstrap';
import { useEffect, useState } from 'react';
import axios from 'axios';
const initialValues= {
    terms: false,
    email: '',
    password: ''
}
const errorMessages = {
    email: 'Geçerli bir email adresi giriniz',
    password: 'Şifreniz en az 8 karakter olmalıdır, en az bir büyük harf, bir küçük harf,bir sembol ve bir rakam içermelidir',
}
export function Login() {
    const [formData, setFormData] = useState(initialValues);
    const [errors, setErrors] = useState({
        email: false,
        password: false,
        terms: false,
    });
    const [isValid, setIsValid] = useState(false);
    const validateEmail = (email) => {
  return String(email)
    .toLowerCase()
    .match(
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
    );
};
    let regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@.#$!%*?&])[A-Za-z\d@.#$!%*?&]{8,15}$/;
     
    useEffect(() => {
        if(validateEmail(formData.email) && regex.test(formData.password)&&formData.terms) {
            setIsValid(true);
        } else {
            setIsValid(false);
        }
    }, [formData]);

    const handleChange = (event) => {
        const { name, type, value, checked } = event.target;
        const newValue = type === 'checkbox' ? checked : value;
        setFormData({
            ...formData,
            [name]: newValue
        });
        if(name === 'email') {
            if(validateEmail(value)) {
                setErrors({...errors, email: false});
            } else {
                setErrors({...errors, email: true});
            }
        }
        if(name === 'password') {
            if(regex.test(value.trim())){
                setErrors({...errors, password: false});
            } else {
                setErrors({...errors, password: true});
            }
        }
        if (name == 'terms') {
            if (checked) {
            setErrors({ ...errors, [name]: false });
        } else {
            setErrors({ ...errors, [name]: true });
        }
    }

    }
    const handleSubmit = (event) => {
        event.preventDefault();
        if(!isValid) return;
        axios.post('https://reqres.in/api/users', formData)
       .then((res) => {
            console.log(res.data);  
       })
       .catch((err) => {
            console.error(err);
       });

    }
    return (
    <Card>
        <CardHeader>
            Kayıt Ol 
        </CardHeader>
        <CardBody>
            <Form onSubmit={handleSubmit}>
  <FormGroup>
    <Label for="email">
      Email:
    </Label>
    <Input
      id="email"
      name="email"
      placeholder="Kurumsal email adresinizi giriniz"
      type="email"
        onChange={handleChange}
        value={formData.email}
        invalid={errors.email}
    />
    {errors.email && <FormFeedback>{errorMessages.email}</FormFeedback>}
  </FormGroup>
   <FormGroup>
    <Label for="password">
      Password:
    </Label>
    <Input
      id="password"
      name="password"
      placeholder="Güçlü bir şifre seçiniz"
      type="password"
        onChange={handleChange}
        value={formData.password}
        invalid={errors.password}
    />
    {errors.password && <FormFeedback>{errorMessages.password}</FormFeedback>}
  </FormGroup>
  <FormGroup check>
        <Input
          id="terms"
          name="terms"
          checked={formData.terms}
          type="checkbox"
          onChange={handleChange}
          invalid={errors.terms}
        />
        <Label htmlFor="terms" check>
          I agree to terms of service and privacy policy
        </Label>
      </FormGroup>
  <Button disabled={!isValid}>
    Kayıt Ol
  </Button>
            </Form>
        </CardBody>
    </Card>
    );
}