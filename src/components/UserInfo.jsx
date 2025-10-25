import Form from './Form';
import FormInput from './FormInput';
import Heading from './Heading';
import ButtonControls from './ButtonControls';

function UserInfo({
  onUserEnter: { setEmail, setName, setContact },
  user: { name, email, contact },
  onShowDisplay,
}) {
  return (
    <>
      <Heading title='User Information' />
      <Form>
        <FormInput
          onFormEnter={setName}
          formText={name}
          type='text'
          label='Full Name'
          id='name'
        />
        <FormInput
          onFormEnter={setEmail}
          formText={email}
          type='email'
          label='Email Address'
          id='email'
        />
        <FormInput
          onFormEnter={setContact}
          formText={contact}
          type='number'
          label='Phone Number'
          id='number'
        />
        <ButtonControls onButtonPress={onShowDisplay} />
      </Form>
    </>
  );
}

export default UserInfo;
