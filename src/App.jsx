import Counter from "./Counter";
import Toggle from "./Toggle";
import TextUpdater from "./TextUpdater";
import ShowHide from "./ShowHide";
import FavoriteColor from "./FavoriteColor";
import UserForm from "./UserForm";

function App() {
  return (
    <div>
      <Counter />
      <hr />

      <Toggle />
      <hr />

      <TextUpdater />
      <hr />

      <ShowHide />
      <hr />

      <FavoriteColor />
      <hr />

      <UserForm />
    </div>
  );
}

export default App;