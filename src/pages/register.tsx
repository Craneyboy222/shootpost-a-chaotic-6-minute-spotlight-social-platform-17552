import React from 'react';
import { NextPage } from 'next';
import { useForm } from 'react-hook-form';
import { RegisterForm } from '../components';

const Register: NextPage = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data: any) => {
    // Handle registration logic
    console.log(data);
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <RegisterForm onSubmit={handleSubmit(onSubmit)} register={register} errors={errors} />
    </div>
  );
};

export default Register;