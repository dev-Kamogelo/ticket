import Button from "./Button";

type HeaderProps = {
    onNavigation: (page: string) => void
}

function Header({onNavigation}: HeaderProps) {
    return (
        <div className="p-3 shadow w-full ">
            <div className="flex gap-2 justify-center">
                <Button label="Contact" className="bg-amber-500 p-2" onClick={() => onNavigation('contact')}/>  
                {/*<Button label="Tickets" className="bg-amber-500 p-2" onClick={() => onNavigation('tickets')}/>*/} 
            </div>
            
        </div>
    );
};

export default Header;