import DodTabsClient from "./DodTabsClient";
import DosList from "./DosList";
import DontList from "./DontsList";

const DodComponent = ({ dodData }) => {
  return (
    <DodTabsClient
      dos={<DosList dos={dodData?.dosDtoList || []} />}
      donts={<DontList donts={dodData?.dontsDtoList || []} />}
    />
  );
};

export default DodComponent;
