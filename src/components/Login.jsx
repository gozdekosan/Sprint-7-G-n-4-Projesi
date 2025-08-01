import {
  Button,
  Form,
  FormGroup,
  FormFeedback,
  Input,
  Label,
  Card,
  CardBody,
  CardHeader,
  Container,
  Row,
  Col
} from 'reactstrap';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const initialValues = {
  terms: false,
  email: '',
  password: ''
};

const errorMessages = {
  email: 'Geçerli bir email adresi giriniz',
  password: 'Şifreniz en az 8 karakter olmalıdır, en az bir büyük harf, bir küçük harf,bir sembol ve bir rakam içermelidir',
};

export function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(initialValues);
  const [errors, setErrors] = useState({
    email: false,
    password: false,
    terms: false,
  });
  const [isValid, setIsValid] = useState(false);

  const validateEmail = (email) => {
    return String(email).toLowerCase().match(
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
    );
  };

  let regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@.#$!%*?&])[A-Za-z\d@.#$!%*?&]{8,15}$/;

  useEffect(() => {
    if (validateEmail(formData.email) && regex.test(formData.password) && formData.terms) {
      setIsValid(true);
    } else {
      setIsValid(false);
    }
  }, [formData]);

  const handleChange = (event) => {
    const { name, type, value, checked } = event.target;
    const newValue = type === 'checkbox' ? checked : value;

    setFormData({ ...formData, [name]: newValue });

    if (name === 'email') {
      setErrors({ ...errors, email: !validateEmail(value) });
    }

    if (name === 'password') {
      setErrors({ ...errors, password: !regex.test(value.trim()) });
    }

    if (name === 'terms') {
      setErrors({ ...errors, terms: !checked });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!isValid) return;

    axios.post('https://reqres.in/api/users', formData)
  .then((res) => {
    navigate('/success'); 
  })
  .catch((err) => {
    console.error(err);
  });
  };

  return (
      <Row className="justify-content-center">
        <Col md="6" lg="5">
          <Card>
            <CardHeader>Kayıt Ol</CardHeader>
            <CardBody>
              <Form onSubmit={handleSubmit}>
                <FormGroup>
                  <Label for="email">Email:</Label>
                  <Input
                    id="email"
                    name="email"
                    placeholder="Kurumsal email adresinizi giriniz"
                    type="email"
                    onChange={handleChange}
                    value={formData.email}
                    invalid={errors.email}
                    data-cy="email-input"
                  />
                  {errors.email && (
                    <FormFeedback data-cy="error-message">{errorMessages.email}</FormFeedback>
                  )}
                </FormGroup>

                <FormGroup>
                  <Label for="password">Password:</Label>
                  <Input
                    id="password"
                    name="password"
                    placeholder="Güçlü bir şifre seçiniz"
                    type="password"
                    onChange={handleChange}
                    value={formData.password}
                    invalid={errors.password}
                    data-cy="password-input"
                  />
                  {errors.password && (
                    <FormFeedback data-cy="error-message">{errorMessages.password}</FormFeedback>
                  )}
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
                    I agree to terms of service and privacy policy.
                  </Label>
                </FormGroup>

                <Button type="submit" disabled={!isValid} data-cy="submit-button" color="primary" block>
                  Kayıt Ol
                </Button>
              </Form>
            </CardBody>
          </Card>
        </Col>
      </Row>
  );
}
