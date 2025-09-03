import EmptyIllustration from '../../../assets/images/Illustration/recruiting-professionals-studying-candidate-profiles.png'
import AddOrder2 from './modals/AddOrder2'
const EmptyOrder = () => {
  return (
    <div className="w-full h-full flex flex-col justify-center text-offBlue items-center min-h-[600px] gap-4 container mx-auto">
        <img src={EmptyIllustration} alt="Empty state" width={500} height={500} />
      <h2 className="text-center text-4xl  font-bold">You have not added any Orders yet!</h2>
      <div className="text-center">
      <p>Initiate your business transactions:</p>
      <p>Start by adding orders to your system</p>
      </div>        
        <AddOrder2 />
    </div>
  )
}

export default EmptyOrder
