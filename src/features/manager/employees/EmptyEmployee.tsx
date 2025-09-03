import EmptyIllustration from '../../../assets/images/Illustration/recruiting-professionals-studying-candidate-profiles.png'
import AddEmployee2 from './modal/AddEmployee2';
const EmptyEmployee = () => {
  return (
    <div className="w-full h-full flex flex-col justify-center text-offBlue items-center min-h-[600px] gap-4 container mx-auto">
        <img src={EmptyIllustration} alt="Empty state" width={500} height={500} />
      <h2 className="text-center text-4xl  font-bold">You have not added any Staff yet!</h2>
      <div className="text-center">
      <p>Unlock the potential of your organization:</p>
      <p>Add staffs to your system</p>
      </div>        
      <AddEmployee2 />
    </div>
  )
}

export default EmptyEmployee
