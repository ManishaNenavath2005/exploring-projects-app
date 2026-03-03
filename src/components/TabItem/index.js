import './index.css'

const TabItem = props => {
  const {tabDetails , updatedActiveTabId, isActive} = props
  const {tabId, displayText} = tabDetails
  
  const onClickTabItem = () => {
    updatedActiveTabId(tabId)
  }
  const isActiveClassName = isActive ? 'active-tab-btn' : ''
  return (
    <li className="tab-item-container ">
      <button type="button" className={`tab-btn ${isActiveClassName}`}   onClick = {onClickTabItem}>
        {displayText}
      </button>
    </li>
  )
}

export default TabItem
