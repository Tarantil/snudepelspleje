import { CustomerInfo } from "@/types/booking";
import Input from "../../controls/Input";
import Textarea from "../../controls/Textarea";
import classes from "./Step.module.css";

type InfoSectionProps = {
    info: CustomerInfo;
    onInfoChange: (info: CustomerInfo) => void;
  };
  
export default function InfoSection({info, onInfoChange}:InfoSectionProps){
    return (
            <div className={classes.formWrap}>
                <div className={classes.formRow}>
                    <Input 
                        label="Dit navn" 
                        type="text" 
                        name="name" 
                        required={true} 
                        placeholder="Indtast dit navn" 
                        value={info.name}
                        onChange={(e) =>
                            onInfoChange({
                            ...info,
                            name: e.target.value,
                            })
                        }
                    />
                    <Input 
                        label="Telefonnummer" 
                        type="tel" 
                        name="phone" 
                        required={true} 
                        placeholder="+45 12 34 56 78"
                        value={info.phone}
                        onChange={(e) =>
                            onInfoChange({
                            ...info,
                            phone: e.target.value,
                            })
                        }
                    />
                </div>
                <Input 
                    label="E-mail" 
                    type="email" 
                    name="email" 
                    required={true} 
                    placeholder="email@email.dk"
                    value={info.email}
                    onChange={(e) =>
                        onInfoChange({
                        ...info,
                        email: e.target.value,
                        })
                    }
                />
                <div className={classes.formRow}>
                    <Input 
                        label="Kæledyrets navn" 
                        type="text" name="pet" 
                        required={true} 
                        placeholder="Fx Charlie"
                        value={info.petName}
                        onChange={(e) =>
                            onInfoChange({
                            ...info,
                            petName: e.target.value,
                            })
                        }
                    />
                    <Input 
                        label="Race" 
                        type="text" 
                        name="race"
                        value={info.breed}
                        onChange={(e) =>
                            onInfoChange({
                            ...info,
                            breed: e.target.value,
                            })
                        }
                    />
                </div>
                <Textarea 
                    label="Særlige ønsker eller informationer" 
                    placeholder="Fx allergi, sensitiv hud, elle andre vigtige oplysninger" 
                    name="info"
                    value={info.notes}
                    onChange={(e) =>
                        onInfoChange({
                        ...info,
                        notes: e.target.value,
                        })
                    }
                />
            </div>
    );
}