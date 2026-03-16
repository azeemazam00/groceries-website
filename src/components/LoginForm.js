import { Formik, Field, Form, ErrorMessage } from 'formik';
import * as Yup from 'yup';

const validationSchema = Yup.object({
  username: Yup.string().required('Username is required'),
  password: Yup.string().required('Password is required'),
});

const LoginForm = () => (
  <Formik
    initialValues={{ username: '', password: '' }}
    validationSchema={validationSchema}
    onSubmit={(values) => {
      // Handle form submission
      console.log(values);
    }}
  >
    <Form>
      <div>
        <label htmlFor="username">Username</label>
        <Field type="text" id="username" name="username" />
        <ErrorMessage name="username" component="div" />
      </div>
      <div>
        <label htmlFor="password">Password</label>
        <Field type="password" id="password" name="password" />
        <ErrorMessage name="password" component="div" />
      </div>
      <button type="submit">Login</button>
    </Form>
  </Formik>
);

export default LoginForm;
