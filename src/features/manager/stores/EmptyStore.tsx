import EmptyIllustration from '../../../assets/images/Illustration/recruiting-professionals-studying-candidate-profiles.png'
import AddStore from './modals/AddStore'
const EmptyStore = () => {
  return (
    <div className="w-full h-full flex flex-col justify-center text-offBlue items-center min-h-[600px] gap-4 container mx-auto">
        <img src={EmptyIllustration} alt="Empty state" width={500} height={500} />
      <h2 className="text-center text-4xl  font-bold">You have not added any Items yet!</h2>
      <div className="text-center">
      <p>Grow your business footprint: Start by</p>
      <p>Adding Items to your inventory</p>
      </div>        
        <AddStore />
    </div>
  )
}

export default EmptyStore
