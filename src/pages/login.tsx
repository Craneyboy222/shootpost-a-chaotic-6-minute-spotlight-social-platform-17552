import React from 'react';
import { NextPage } from 'next';
import { useForm } from 'react-hook-form';
import { LoginForm } from '../components';

const Login: NextPage = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data: any) => {
    // Handle login logic
    console.log(data);
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <LoginForm onSubmit={handleSubmit(onSubmit)} register={register} errors={errors} />
    </div>
  );
};

export default Login;