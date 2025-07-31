import {Button, Form, FormGroup,FormFeedback, Input, Label,Card,CardBody, CardHeader} from 'reactstrap';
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
export function Register() {
    const [formData, setFormData] = useState(initialValues);
    const [errors, setErrors] = useState({
        email: false,
        password: false,
        terms: false,
    });
    
    const handleChange = (event) => {
        const { name, type, value, checked } = event.target;
        const newValue = type === 'checkbox' ? checked : value;
        setFormData({
            ...formData,
            [name]: newValue
        });
    }

    }
    const handleSubmit = (event) => {
        event.preventDefault();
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
        />
        <Label htmlFor="terms" check>
          I agree to terms of service and privacy policy
        </Label>
      </FormGroup>
  <Button>
    Kayıt Ol
  </Button>
            </Form>
        </CardBody>
    </Card>
    );
