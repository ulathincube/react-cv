import FormGroup from './FormGroup';
import FormInput from './FormInput';
import Heading from './Heading';

function UserInfo({
  onUserEnter: { setEmail, setName, setContact },
  user: { name, email, contact },
}) {
  return (
    <>
      <Heading title='User Information' />
      <FormGroup>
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
      </FormGroup>
    </>
  );
}

export default UserInfo;
