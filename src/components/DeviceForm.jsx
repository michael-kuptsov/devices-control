import {PLATFORMS} from "../constants/platforms.js";
import { useState } from "react";

export default function DeviceForm() {
    const [name, setName] = useState('');
    const [platform, setPlatform] = useState(PLATFORMS[0]);
    const [isActive, setIsActive] = useState(false);
    function handleSubmit(event) {
        event.preventDefault();
        const deviceData = {
            name,
            platform,
            isActive
        }
        console.log(deviceData);

    }
    function handleNameChange(event) {
        setName(event.target.value);
    }

    return (
        <form className="panel" aria-label="Register device" onSubmit={handleSubmit}>
            <p>
                <label htmlFor="device-name">
                    Device name{" "}
                    <input type="text"
                     name="name"
                      id="device-name"
                      value={name}
                      onChange={handleNameChange} />

                      {/* onChange откуда оно берется? Оно берется из handleNameChange.Как знает когда вызывать? React вызывает его при изменении значения input */}
                      {/* onChange вызывается автоматически React при изменении значения input */}
                      
                </label>
            </p>
            <p>
                <label>
                    Operating system{" "}
                    <select name="platform" id="device-platform" value={platform} onChange={event =>setPlatform(event.target.value)}>
                        {/* onChange такая же зарезервированная еденица как и value id,его имя не меняется- React вызывает его при изменении значения select */}
                        {PLATFORMS.map((platform) => (
                            <option key={platform} value={platform}>{platform}</option>
                        ))}
                    </select>
                </label>
            </p>
            <p>
                <label>
                    <input type="checkbox" name="isActive" id="device-isActive" checked={isActive} onChange={event => setIsActive(event.target.checked)} /> Active
                </label>
            </p>
            <div className="actions">
                <button type="submit">Add device</button>
                <button type="button">Cancel</button>
            </div>
        </form>
    );
}
