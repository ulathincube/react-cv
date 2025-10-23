import Form from './Form';
import FormInput from './FormInput';
import Heading from './Heading';
import Button from './Button';

function UserInfo() {
  return (
    <>
      <Heading title='User Information' />
      <Form>
        <FormInput type='text' label='Full Name' id='name' />
        <FormInput type='email' label='Email Address' id='email' />
        <FormInput type='tel' label='Phone Number' id='tel' />
        <Button />
      </Form>
    </>
  );
}

export default UserInfo;
