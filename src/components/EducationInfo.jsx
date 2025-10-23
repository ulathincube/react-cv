import Form from './Form';
import FormInput from './FormInput';
import Button from './Button';
import Heading from './Heading';

function EducationInfo() {
  return (
    <>
      <Heading title='Education' />
      <Form>
        <FormInput type='text' label='School' id='school' />
        <FormInput type='text' label='Title of Study' id='studies' />
        <FormInput type='date' label='Graduation Date' id='complete' />
        <Button />
      </Form>
    </>
  );
}

export default EducationInfo;
