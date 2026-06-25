

import React from 'react';
import { Formik, Form, Field, ErrorMessage} from 'formik';
import * as Yup from 'yup';

const RegistrationSchema = Yup.object().shape({
    fullname: Yup.string()
        .min(2, 'Too Short!')
        .required('Username is Required'),
    email: Yup.string()
        .email('Invalid email')
        .required('Email is Required'),
    mobile: Yup.string()
        .matches(/^[0-9]{10}$/, 'Mobile number must be exactly 10 digits')
        .required('Mobile number is Required'),
    password: Yup.string()
        .length(6, 'Password must be exactly 6 characters')
        .required('Password is Required'),
    confirmPassword: Yup.string() 
        .oneOf([Yup.ref('password'), null], 'Passwords must match') 
        .required('Confirm Password is Required')
});
  
function SimpleForm() {
  return (
    <Formik
      initialValues={{ fullname: '', email: '', mobile: '', password: '', confirmPassword: '' }}
      validationSchema={RegistrationSchema}
      onSubmit={(values, { resetForm }) => {
        console.log('Submitted:', values);
        resetForm();
      }}
    >
      <Form className="border border-black p-4 rounded max-w-md mx-auto flex flex-col gap-4">
        <div>
          <label className="block mb-1">FullName</label>
          <Field
            name="fullname"
            type="text"
            placeholder="Firstname Lastname"
            className="w-full border border-black p-2 rounded"
          />
          <ErrorMessage 
            name="fullname" 
            component="div" 
            className="text-red-500" />
        </div>

        <div>
          <label className="block mb-1">Email Address</label>
          <Field
            name="email"
            type="email"
            placeholder="Email"
            className="w-full border border-black p-2 rounded"
          />
          <ErrorMessage 
            name="email" 
            component="div" 
            className="text-red-500" />
        </div>
        
        <div>
          <label className="block mb-1">Mobile Number</label>
          <Field
            name="mobile"
            type="text"
            placeholder="Mobile Number" 
            className="w-full border border-black p-2 rounded"
          />
          <ErrorMessage 
            name="mobile"
            component="div"
            className="text-red-500" />
        </div>
        
        <div>
            <label className="block mb-1">Password</label>
            <Field
              name="password"
              type="password"
              placeholder="Password"
              className="w-full border border-black p-2 rounded"
            />
            <ErrorMessage 
              name="password" 
              component="div" 
              className="text-red-500" />
        </div>
        
        <div>
          <label className="block mb-1">Confirm Password</label>
          <Field
            name="confirmPassword"
            type="password"
            placeholder="Confirm Password"
            className="w-full border border-black p-2 rounded"
          />
          <ErrorMessage 
            name="confirmPassword" 
            component="div" 
            className="text-red-500" />
        </div>

        <button
          type="submit"
          className="bg-black text-white p-2 rounded hover:bg-gray-500 cursor-pointer"
        >
          Submit
        </button>
      </Form>
    </Formik>
  );
}

export default function FormikYupValidation() {
  return (
    <div>
      <SimpleForm />
    </div>
  );
}